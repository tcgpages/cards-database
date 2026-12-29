import { Card } from "../../../interfaces"
import Set from "../Y30"

const card: Card = {
	set: Set,
	name: { ja: "ワルビル" },
	illustrator: "Naoki Saito",
	category: "Pokemon",
	hp: 90,
	types: ["Darkness"],

	description: { ja: "数匹で 群れを 作る。 眼球を カバーする 膜が 砂嵐から 目を 守る。" },
	stage: "Stage1",
	evolveFrom: { ja: "メグロコ" },

	attacks: [
		{
			name: { ja: "くらいつく" },
			damage: 10,
			cost: ["Darkness"],
			effect: { ja: "次の相手の番、このワザを受けたポケモンは、にげられない。" },
		},
		{
			name: { ja: "ダブルスイング" },
			damage: "60×",
			cost: ["Darkness", "Colorless", "Colorless"],
			effect: { ja: "コインを2回投げ、オモテの数×60ダメージ。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [{ type: "Psychic", value: "-20" }],

	retreat: 2,

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 564397,
				tcgplayer: 605450,
			},
		},
	],
	rarity: "None",
	dexId: [552],
}

export default card
