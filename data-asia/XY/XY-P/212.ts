import { Card } from "../../../interfaces"
import Set from "../XY-P"

const card: Card = {
	set: Set,
	name: { ja: "シェイミEX" },
	illustrator: "Kanako Eo",
	category: "Pokemon",
	hp: 110,
	types: ["Grass"],
	stage: "Basic",
	suffix: "EX",

	abilities: [
		{
			type: "Ability",
			name: { ja: "かんしゃのかおり" },
			effect: { ja: "自分のベンチのたねポケモン全員のHPを、それぞれ「20」回復する。この特性は、自分の番に1回使える。" },
		},
	],

	attacks: [
		{
			name: { ja: "フラワーゲイン" },
			damage: 60,
			cost: ["Grass", "Colorless", "Colorless"],
			effect: { ja: "このポケモンのHPを「20」回復し、特殊状態もすべて回復する。" },
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "holo",
			foil: "mirror",
			thirdParty: {
				tcgplayer: 602116,
				cardmarket: 553773,
			},
		},
	],
	rarity: "Promo",
	dexId: [492],
}

export default card
