<?php declare(strict_types=1);

namespace Bepo\TurboSuggest\Migration;

use Doctrine\DBAL\Connection;
use Shopware\Core\Framework\Migration\MigrationStep;

class Migration1797955200AddPageNameMatchingAndOptionalLanguage extends MigrationStep
{
    public function getCreationTimestamp(): int
    {
        return 1797955200;
    }

    public function update(Connection $connection): void
    {
        // A term without a language matches in every language
        $connection->executeStatement(
            'ALTER TABLE `bepo_turbo_suggest_term` MODIFY COLUMN `language_id` BINARY(16) NULL'
        );

        // Off for existing targets, so an update does not change their behavior
        $this->addColumn($connection, 'bepo_turbo_suggest_target', 'match_page_name', 'TINYINT(1)', false, '0');
    }

    public function updateDestructive(Connection $connection): void
    {
    }
}
