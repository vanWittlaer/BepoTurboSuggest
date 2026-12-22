import template from './bepo-turbo-suggest-target-detail.html.twig';

const { Component, Mixin } = Shopware;
const { Criteria } = Shopware.Data;
const { mapPropertyErrors } = Component.getComponentHelper();

Component.register('bepo-turbo-suggest-target-detail', {
    template,

    inject: ['repositoryFactory'],

    mixins: [Mixin.getByName('notification')],

    data() {
        return {
            searchTarget: null,
            isLoading: false,
            isSaveSuccessful: false,
            processSuccess: false,
            showTermModal: false,
            currentTerm: null,
        };
    },

    metaInfo() {
        return {
            title: this.$createTitle(this.identifier),
        };
    },

    computed: {
        identifier() {
            return this.searchTarget !== null ? this.searchTarget.id : '';
        },

        searchTargetRepository() {
            return this.repositoryFactory.create('bepo_turbo_suggest_target');
        },

        searchTermRepository() {
            return this.repositoryFactory.create('bepo_turbo_suggest_term');
        },

        isCreateMode() {
            return this.$route.params.id === 'create';
        },

        isSystemDefaultLanguage() {
            return (
                Shopware.Context.api.languageId ===
                Shopware.Context.api.systemLanguageId
            );
        },

        ...mapPropertyErrors('searchTarget', [
            'title',
            'teaserText',
            'mediaId',
            'categoryId',
            'landingPageId',
            'productId',
            'salesChannelId',
            'priority',
        ]),

        termColumns() {
            return [
                {
                    property: 'term',
                    dataIndex: 'term',
                    label: this.$tc('bepo-turbo-suggest.detail.columnTerm'),
                    allowResize: true,
                    primary: true,
                    editable: true,
                },
                {
                    property: 'language.name',
                    dataIndex: 'language.name',
                    label: this.$tc('bepo-turbo-suggest.detail.columnLanguage'),
                    allowResize: true,
                },
                {
                    property: 'active',
                    dataIndex: 'active',
                    label: this.$tc(
                        'bepo-turbo-suggest.detail.columnTermActive'
                    ),
                    allowResize: true,
                    align: 'center',
                },
            ];
        },
    },

    watch: {
        'searchTarget.categoryId'(newValue) {
            if (newValue) {
                this.searchTarget.landingPageId = null;
                this.searchTarget.productId = null;
            }
        },

        'searchTarget.landingPageId'(newValue) {
            if (newValue) {
                this.searchTarget.categoryId = null;
                this.searchTarget.productId = null;
            }
        },

        'searchTarget.productId'(newValue) {
            if (newValue) {
                this.searchTarget.categoryId = null;
                this.searchTarget.landingPageId = null;
            }
        },
    },

    created() {
        this.loadEntityData();
    },

    methods: {
        loadEntityData() {
            this.isLoading = true;

            if (this.isCreateMode) {
                const context = Shopware.Context.api;
                this.searchTarget = this.searchTargetRepository.create(context);
                this.searchTarget.priority = 0;
                this.searchTarget.matchPageName = true;
                this.isLoading = false;
                return;
            }

            const criteria = new Criteria();
            criteria.addAssociation('category');
            criteria.addAssociation('landingPage');
            criteria.addAssociation('product');
            criteria.addAssociation('salesChannel');
            criteria.addAssociation('media');
            criteria.addAssociation('searchTerms.language');

            this.searchTargetRepository
                .get(this.$route.params.id, Shopware.Context.api, criteria)
                .then((entity) => {
                    this.searchTarget = entity;
                    this.isLoading = false;
                });
        },

        onSave() {
            this.isLoading = true;

            return this.searchTargetRepository
                .save(this.searchTarget, Shopware.Context.api)
                .then(() => {
                    this.isSaveSuccessful = true;
                    this.isLoading = false;

                    if (this.isCreateMode) {
                        // Reload once the route has the id, otherwise the next save would try to create the target again
                        this.$router
                            .push({
                                name: 'bepo.turbo.suggest.target.detail',
                                params: { id: this.searchTarget.id },
                            })
                            .then(() => this.loadEntityData());
                        return;
                    }

                    this.loadEntityData();
                })
                .catch(() => {
                    this.isLoading = false;
                });
        },

        onCancel() {
            this.$router.push({ name: 'bepo.turbo.suggest.target.list' });
        },

        onAddTerm() {
            if (!this.searchTarget || !this.searchTarget.id) {
                this.createNotificationError({
                    message: this.$tc(
                        'bepo-turbo-suggest.detail.errorSaveTargetFirst'
                    ),
                });
                return;
            }

            const context = Shopware.Context.api;
            this.currentTerm = this.searchTermRepository.create(context);
            this.currentTerm.searchTargetId = this.searchTarget.id;
            this.currentTerm.active = true;
            this.showTermModal = true;
        },

        onEditTerm(term) {
            this.currentTerm = term;
            this.showTermModal = true;
        },

        // The unique key in the database does not cover terms without a language (NULL)
        isDuplicateTerm(term) {
            const normalize = (value) => value.trim().toLowerCase();

            return this.searchTarget.searchTerms.some((other) => {
                return (
                    other.id !== term.id &&
                    normalize(other.term) === normalize(term.term) &&
                    (other.languageId ?? null) === (term.languageId ?? null)
                );
            });
        },

        onSaveTerm() {
            if (!this.currentTerm.term) {
                this.createNotificationError({
                    message: this.$tc(
                        'bepo-turbo-suggest.detail.errorTermRequired'
                    ),
                });
                return;
            }

            if (this.isDuplicateTerm(this.currentTerm)) {
                this.createNotificationError({
                    message: this.$tc(
                        'bepo-turbo-suggest.detail.errorTermDuplicate'
                    ),
                });
                return;
            }

            this.isLoading = true;

            this.searchTermRepository
                .save(this.currentTerm, Shopware.Context.api)
                .then(() => {
                    this.createNotificationSuccess({
                        message: this.$tc(
                            'bepo-turbo-suggest.detail.successTermSaved'
                        ),
                    });

                    this.showTermModal = false;
                    this.currentTerm = null;

                    this.loadEntityData();
                })
                .catch(() => {
                    this.isLoading = false;
                    this.createNotificationError({
                        message: this.$tc(
                            'global.notification.notificationSaveErrorMessage'
                        ),
                    });
                });
        },

        onCancelTerm() {
            this.showTermModal = false;
            this.currentTerm = null;
        },

        onDeleteTerm(term) {
            this.searchTermRepository
                .delete(term.id, Shopware.Context.api)
                .then(() => {
                    this.createNotificationSuccess({
                        message: this.$tc(
                            'global.notification.notificationDeleteSuccessMessage'
                        ),
                    });
                    this.loadEntityData();
                })
                .catch(() => {
                    this.createNotificationError({
                        message: this.$tc(
                            'global.notification.notificationDeleteErrorMessage'
                        ),
                    });
                });
        },

        saveOnLanguageChange() {
            return this.onSave();
        },

        abortOnLanguageChange() {
            return this.loadEntityData();
        },

        onChangeLanguage() {
            this.loadEntityData();
        },
    },
});
