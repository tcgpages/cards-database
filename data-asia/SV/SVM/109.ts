import { Card } from "../../../interfaces"
import Set from "../SVM"

const card: Card = {
	set: Set,
	name: { ja: "ヤヤコマ" },
	illustrator: "sui",
	category: "Pokemon",
	hp: 60,
	types: ["Colorless"],

	description: { ja: "普段は 穏やかな 気性だが 戦いになると ホルモンバランスが 変わり 攻撃的になる。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "きゅうこうか" },
			damage: 30,
			cost: ["Colorless"],
			effect: { ja: "このポケモンにも10ダメージ。" },
		},
	],

	weaknesses: [{ type: "Lightning", value: "×2" }],
	resistances: [{ type: "Fighting", value: "-30" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 801352,
				tcgplayer: 630263,
			},
		},
	],
	regulationMark: "G",
	rarity: "None",
	dexId: [661],
}

export default card
