import { isNumber } from '@/app/utilities';
import Article, { IArticle } from '@/app/models/Article';
interface IProps {
}

class GetCount {
  async execute(input: IProps) {
    const result = await this.query();
    if (result.length >= 1) {
      return { data: result[0] }
    }
    else {
      return { data: {} }
    }
  }

  async query() {

    const startOfMonth = new Date();
    startOfMonth.setDate(1);
    startOfMonth.setHours(0, 0, 0, 0); // Start of the current month

    const endOfMonth = new Date();
    endOfMonth.setMonth(endOfMonth.getMonth() + 1); // Move to the next month
    endOfMonth.setDate(0); // Last day of the current month
    endOfMonth.setHours(23, 59, 59, 999); // End of the current month


    const query = [
      {
        $facet: {
          // Count featured tutorials (status: 1) for all time
          totalFeaturedAllTime: [
            {
              $match: {
                isFeatured: true, // Only count featured tutorials
              },
            },
            {
              $count: "totalFeaturedAllTime", // Count of all featured tutorials
            },
          ],

          // Count all tutorials created this month
          totalTutorialsThisMonth: [
            {
              $match: {
                createdAt: {
                  $gte: startOfMonth, // Tutorials created from the start of the month
                  $lte: endOfMonth, // Tutorials created until the end of the month
                },
              },
            },
            {
              $count: "totalTutorialsThisMonth", // Count of all tutorials this month
            },
          ],
        },
      },
      {
        $project: {
          totalFeaturedAllTime: { $ifNull: [{ $arrayElemAt: ["$totalFeaturedAllTime.totalFeaturedAllTime", 0] }, 0] },
          totalTutorialsThisMonth: { $ifNull: [{ $arrayElemAt: ["$totalTutorialsThisMonth.totalTutorialsThisMonth", 0] }, 0] },
        },
      },
    ];


    return await (new Article()).aggregate(query);
  }
}

export default new GetCount();
