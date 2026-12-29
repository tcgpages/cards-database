import { Card } from "../../../interfaces"
import Set from "../SGG"

const card: Card = {
	set: Set,
	name: { ja: "イベルタル" },
	illustrator: "kawayoo",
	category: "Pokemon",
	hp: 130,
	types: ["Darkness"],

	description: { ja: "寿命が つきるとき あらゆる 生き物の 命を 吸いつくし 繭の 姿に 戻るという。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "ダークカッター" },
			damage: 50,
			cost: ["Darkness", "Darkness"],
		},
		{
			name: { ja: "いちげきのつばさ" },
			damage: 110,
			cost: ["Darkness", "Darkness", "Darkness"],
		},
	],

	weaknesses: [{ type: "Lightning", value: "×2" }],
	resistances: [{ type: "Fighting", value: "-30" }],

	retreat: 2,

	variants: [
		{
			type: "holo",
			thirdParty: {
				cardmarket: 564243,
				tcgplayer: 593917,
			},
		},
	],
	regulationMark: "E",
	rarity: "None",
	dexId: [717],
}

export default card
