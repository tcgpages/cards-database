import { Card } from "../../../interfaces"
import Set from "../L1b"

const card: Card = {
	set: Set,
	name: { ja: "レディアン" },
	illustrator: "Yuka Morii",
	category: "Pokemon",
	hp: 80,
	types: ["Grass"],

	description: { ja: "せなかの ほしもようは よぞらの ほしのかずに はんのうして おおきくなったり ちいさくなる。" },
	stage: "Stage1",
	evolveFrom: { ja: "レディバ" },

	attacks: [
		{
			name: { ja: "クイックドロー" },
			damage: 10,
			cost: ["Grass"],
			effect: { ja: "自分の山札からカードを3枚引く。" },
		},
		{
			name: { ja: "スピードスター" },
			damage: 40,
			cost: ["Colorless", "Colorless"],
			effect: { ja: "このワザのダメージは、弱点・抵抗力と、相手のバトルポケモンにかかっている効果の計算をしない。" },
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [{ type: "Fighting", value: "-20" }],

	retreat: 0,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 670004,
				tcgplayer: 608246,
			},
		},
		{
			type: "reverse",
			stamp: ["1st-edition"],
			foil: "mirror",
			thirdParty: { cardmarket: 670004 },
		},
	],
	rarity: "Rare",
	dexId: [166],
}

export default card
