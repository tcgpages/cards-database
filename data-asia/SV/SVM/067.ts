import { Card } from "../../../interfaces"
import Set from "../SVM"

const card: Card = {
	set: Set,
	name: { ja: "カバルドン" },
	illustrator: "Kurata So",
	category: "Pokemon",
	hp: 150,
	types: ["Fighting"],

	description: { ja: "大きく 口を 開けて 自分の 強さを アピール。 大量の 砂を 巻き上げて 攻撃する。" },
	stage: "Stage1",
	evolveFrom: { ja: "ヒポポタス" },

	attacks: [
		{
			name: { ja: "すなしぶき" },
			damage: 90,
			cost: ["Colorless", "Colorless", "Colorless"],
		},
		{
			name: { ja: "ランドクラッシュ" },
			damage: 140,
			cost: ["Fighting", "Colorless", "Colorless", "Colorless"],
		},
	],

	weaknesses: [{ type: "Grass", value: "×2" }],
	resistances: [],

	retreat: 3,

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 801310,
				tcgplayer: 630221,
			},
		},
	],
	regulationMark: "H",
	rarity: "None",
	dexId: [450],
}

export default card
