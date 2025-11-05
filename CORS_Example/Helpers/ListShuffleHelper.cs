namespace CORS_Example.Helpers
{
    public class ListShuffleHelper<T>
    {
        private static Random rng = new Random();
        public static IEnumerable<T> Shuffle(IEnumerable<T> list)
        {
            List<T> oldList = list.ToList();
            List<T> newList = new();

            while (oldList.Any())
            {
                int randomIndex = rng.Next(oldList.Count());
                newList.Add(oldList[randomIndex]);
                oldList.RemoveAt(randomIndex);
            }

            return newList;
        }
    }
}