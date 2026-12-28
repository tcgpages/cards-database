import { Card } from "../../../interfaces"
import Set from "../PLAY"

const card: Card = {
	set: Set,
	name: { ja: "サンダーex" },
	illustrator: "K Hoshiba",
	category: "Pokemon",
	hp: 100,
	types: ["Lightning"],
	stage: "Basic",
	suffix: "ex",

	attacks: [
		{
			name: { ja: "エレクトロギフト" },
			damage: 10,
			cost: ["Colorless"],
		},
		{
			name: { ja: "でんげきのつばさ" },
			damage: 60,
			cost: ["Lightning", "Lightning", "Colorless"],
			effect: { ja: "自分のベンチポケモン1匹にも、10ダメージ。" },
		},
	],

	weaknesses: [{ type: "Lightning", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "holo",
			foil: "cosmos",
			thirdParty: {
				tcgplayer: 613908,
				cardmarket: 570938,
			},
		},
	],
	rarity: "Promo",
	dexId: [145],
}

export default card
