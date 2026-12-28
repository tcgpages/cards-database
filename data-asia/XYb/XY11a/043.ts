import { Card } from "../../../interfaces"
import Set from "../XY11a"

const card: Card = {
	set: Set,
	name: { ja: "クリムガン" },
	illustrator: "kawayoo",
	category: "Pokemon",
	hp: 120,
	types: ["Dragon"],

	description: { ja: "日光を 翼で 受けて 体を 温める。 体温が 下がると 動けなくなってしまう。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "たかぶるキバ" },
			damage: "20+",
			cost: ["Colorless", "Colorless"],
			effect: { ja: "相手の場にBREAK進化ポケモンがいるなら、60ダメージを追加。" },
		},
		{
			name: { ja: "ギガクロー" },
			damage: 100,
			cost: ["Fire", "Water", "Colorless"],
			effect: { ja: "コインを2回投げ、すべてウラなら、このワザは失敗。" },
		},
	],

	weaknesses: [{ type: "Fairy", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 562661,
				tcgplayer: 603219,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 562661 },
		},
	],
	rarity: "Common",
	dexId: [621],
}

export default card
