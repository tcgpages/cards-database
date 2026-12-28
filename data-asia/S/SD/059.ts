import { Card } from "../../../interfaces"
import Set from "../SD"

const card: Card = {
	set: Set,
	name: { ja: "ガラル ヤドランV" },
	illustrator: "5ban Graphics",
	category: "Pokemon",
	hp: 210,
	types: ["Darkness"],
	stage: "Basic",
	suffix: "V",

	abilities: [
		{
			type: "Ability",
			name: { ja: "はやうちどく" },
			effect: { ja: "このポケモンがバトル場にいるなら、自分の番に1回使える。相手のバトルポケモンをどくにする。" },
		},
	],

	attacks: [
		{
			name: { ja: "あしどめショット" },
			damage: 130,
			cost: ["Darkness", "Darkness", "Colorless"],
			effect: { ja: "次の相手の番、このワザを受けたポケモンは、にげられない。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [],

	retreat: 3,

	variants: [
		{
			type: "normal",
			thirdParty: { cardmarket: 481989 },
		},
	],
	regulationMark: "D",
	rarity: "None",
	dexId: [80],
}

export default card
