import { Card } from "../../../interfaces"
import Set from "../XY3"

const card: Card = {
	set: Set,
	name: { ja: "ヤンチャム" },
	illustrator: "5ban Graphics",
	category: "Pokemon",
	hp: 60,
	types: ["Fighting"],

	description: { ja: "敵に なめられないよう がんばって にらみつけるが 効果は 薄い。 くわえた 葉っぱが トレードマーク。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "グレしんか" },
			cost: ["Colorless"],
			effect: { ja: "自分のベンチに悪ポケモンがいるなら、このポケモンから進化するカードを、自分の山札から1枚選び、このポケモンにのせて進化させる。そして山札を切る。" },
		},
		{
			name: { ja: "がちんこ" },
			damage: 30,
			cost: ["Fighting", "Colorless", "Colorless"],
		},
	],

	weaknesses: [{ type: "Psychic", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 564112,
				tcgplayer: 603510,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 564112 },
		},
	],
	rarity: "Common",
	dexId: [674],
}

export default card
