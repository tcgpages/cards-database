import { Card } from "../../../interfaces"
import Set from "../SVM"

const card: Card = {
	set: Set,
	name: { ja: "ルカリオex" },
	illustrator: "PLANETA Tsuji",
	category: "Pokemon",
	hp: 260,
	types: ["Fighting"],
	stage: "Stage1",
	evolveFrom: { ja: "リオル" },
	suffix: "EX",

	attacks: [
		{
			name: { ja: "はどうアッパー" },
			damage: 50,
			cost: ["Fighting"],
		},
		{
			name: { ja: "トルネードラッシュ" },
			damage: 100,
			cost: ["Fighting", "Colorless"],
			effect: { ja: "次の自分の番、このポケモンの「トルネードラッシュ」のダメージは「+100」される。" },
		},
	],

	weaknesses: [{ type: "Psychic", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "holo",
			thirdParty: {
				cardmarket: 801308,
				tcgplayer: 630219,
			},
		},
	],
	regulationMark: "H",
	rarity: "None",
	dexId: [448],
}

export default card
