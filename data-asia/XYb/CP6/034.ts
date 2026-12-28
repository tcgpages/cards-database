import { Card } from "../../../interfaces"
import Set from "../CP6"

const card: Card = {
	set: Set,
	name: { ja: "ライチュウ" },
	illustrator: "Ken Sugimori",
	category: "Pokemon",
	hp: 100,
	types: ["Lightning"],

	description: { ja: "電撃は １０万ボルトに 達することもあり ヘタにさわると インドゾウでも 気絶する。" },
	stage: "Stage1",
	evolveFrom: { ja: "ピカチュウ" },
	level: 40,

	attacks: [
		{
			name: { ja: "たいでん" },
			cost: ["Lightning"],
			effect: { ja: "自分のトラッシュから雷エネルギーを1枚選び、このポケモンにつける。" },
		},
		{
			name: { ja: "スパークボルト" },
			damage: "70+",
			cost: ["Lightning", "Lightning", "Colorless"],
			effect: { ja: "のぞむなら、このポケモンについているエネルギーをすべてトラッシュしてよい。その場合、70ダメージを追加。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [{ type: "Metal", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 562490,
				tcgplayer: 606154,
			},
		},
	],
	rarity: "Rare",
	dexId: [26],
}

export default card
