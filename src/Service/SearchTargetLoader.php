<?php declare(strict_types=1);

namespace Bepo\TurboSuggest\Service;

use Bepo\TurboSuggest\Core\Content\SearchTarget\SearchTargetCollection;
use Bepo\TurboSuggest\Core\Content\SearchTarget\SearchTargetEntity;
use Bepo\TurboSuggest\Core\Content\SearchTerm\SearchTermEntity;
use Shopware\Core\Framework\DataAbstractionLayer\EntityRepository;
use Shopware\Core\Framework\DataAbstractionLayer\Search\Criteria;
use Shopware\Core\Framework\DataAbstractionLayer\Search\Filter\EqualsFilter;
use Shopware\Core\Framework\DataAbstractionLayer\Search\Filter\OrFilter;
use Shopware\Core\Framework\DataAbstractionLayer\Search\Filter\PrefixFilter;
use Shopware\Core\System\SalesChannel\SalesChannelContext;

class SearchTargetLoader
{
    public function __construct(
        private readonly EntityRepository $bepoTurboSuggestTermRepository,
        private readonly EntityRepository $bepoTurboSuggestTargetRepository,
    ) {
    }

    public function loadMatchingTargets(
        string $searchTerm,
        SalesChannelContext $context
    ): SearchTargetCollection {
        $targets = new SearchTargetCollection();

        if (empty($searchTerm)) {
            return $targets;
        }

        // The collection is keyed by id, so a target matching both ways is only added once
        $this->addTargetsMatchingTerm($targets, $searchTerm, $context);
        $this->addTargetsMatchingPageName($targets, $searchTerm, $context);

        $targets->sort(function (SearchTargetEntity $a, SearchTargetEntity $b) {
            return $b->getPriority() <=> $a->getPriority();
        });

        return $targets;
    }

    private function addTargetsMatchingTerm(
        SearchTargetCollection $targets,
        string $searchTerm,
        SalesChannelContext $context
    ): void {
        $criteria = new Criteria();
        $criteria->addFilter(new PrefixFilter('term', $searchTerm));
        $criteria->addFilter(new OrFilter([
            new EqualsFilter('languageId', $context->getContext()->getLanguageId()),
            new EqualsFilter('languageId', null),
        ]));
        $criteria->addFilter(new EqualsFilter('active', true));
        $criteria->addFilter(new EqualsFilter('searchTarget.salesChannelId', $context->getSalesChannelId()));

        $terms = $this->bepoTurboSuggestTermRepository->search($criteria, $context->getContext());

        foreach ($terms as $term) {
            if (!$term instanceof SearchTermEntity) {
                continue;
            }

            $target = $term->getSearchTarget();
            if ($target instanceof SearchTargetEntity) {
                $targets->add($target);
            }
        }
    }

    private function addTargetsMatchingPageName(
        SearchTargetCollection $targets,
        string $searchTerm,
        SalesChannelContext $context
    ): void {
        $criteria = new Criteria();
        $criteria->addFilter(new EqualsFilter('matchPageName', true));
        $criteria->addFilter(new EqualsFilter('salesChannelId', $context->getSalesChannelId()));
        $criteria->addFilter(new OrFilter([
            new PrefixFilter('category.name', $searchTerm),
            new PrefixFilter('landingPage.name', $searchTerm),
            new PrefixFilter('product.name', $searchTerm),
        ]));

        $targets->merge($this->bepoTurboSuggestTargetRepository->search($criteria, $context->getContext())->getEntities());
    }
}
