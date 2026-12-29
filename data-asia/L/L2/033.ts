import { Card } from "../../../interfaces"
import Set from "../L2"

const card: Card = {
	set: Set,
	name: { ja: "ヨーギラス" },
	illustrator: "Sumiyoshi Kizuki",
	category: "Pokemon",
	hp: 50,
	types: ["Fighting"],

	description: { ja: "つちを たべて いきている。 おおきな やまひとつ たべおわると せいちょうのため ねむりはじめる。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "やまをたべる" },
			cost: ["Colorless"],
			effect: { ja: "相手の山札を上から1枚トラッシュ。その後、このポケモンのHPを「20」回復する。" },
		},
		{
			name: { ja: "とつげき" },
			damage: 20,
			cost: ["Colorless"],
			effect: { ja: "このポケモンにも10ダメージ。" },
		},
	],

	weaknesses: [{ type: "Water", value: "×2" }],
	resistances: [{ type: "Lightning", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 669033,
				tcgplayer: 608827,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 669033 },
		},
		{
			type: "reverse",
			stamp: ["1st-edition"],
			foil: "mirror",
			thirdParty: { cardmarket: 669033 },
		},
		{
			type: "reverse",
			foil: "mirror",
			thirdParty: { cardmarket: 669033 },
		},
	],
	rarity: "Common",
	dexId: [246],
}

export default card
