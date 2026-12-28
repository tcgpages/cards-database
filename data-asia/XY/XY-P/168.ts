import { Card } from "../../../interfaces"
import Set from "../XY-P"

const card: Card = {
	set: Set,
	name: { ja: "アマルルガEX" },
	illustrator: "Toyste Beach",
	category: "Pokemon",
	hp: 180,
	types: ["Water"],
	stage: "Basic",
	suffix: "EX",

	abilities: [
		{
			type: "Ability",
			name: { ja: "いてつくまもり" },
			effect: { ja: "このポケモンがいるかぎり、水エネルギーがついている自分のポケモン全員は、マヒにならない。（受けているマヒは回復する。）" },
		},
	],

	attacks: [
		{
			name: { ja: "クリスタルブレス" },
			damage: 160,
			cost: ["Water", "Water", "Water", "Colorless"],
			effect: { ja: "次の自分の番、このポケモンはワザが使えない。" },
		},
	],

	weaknesses: [{ type: "Metal", value: "×2" }],
	resistances: [],

	retreat: 3,

	variants: [
		{
			type: "holo",
			foil: "mirror",
			thirdParty: {
				tcgplayer: 602072,
				cardmarket: 553543,
			},
		},
	],
	rarity: "Promo",
	dexId: [699],
}

export default card
