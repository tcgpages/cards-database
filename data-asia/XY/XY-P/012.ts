import { Card } from "../../../interfaces"
import Set from "../XY-P"

const card: Card = {
	set: Set,
	name: { ja: "ヒトツキ" },
	illustrator: "5ban Graphics",
	category: "Pokemon",
	hp: 50,
	types: ["Metal"],

	description: { ja: "死者の 魂が 古代の 剣に 宿って 生まれたらしい。 人に とりつき 命を 吸う。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "つるぎのまい" },
			cost: ["Colorless"],
			effect: { ja: "次の自分の番、このポケモンが使う「きりさく」のダメージは「40」になる。" },
		},
		{
			name: { ja: "きりさく" },
			damage: 20,
			cost: ["Metal", "Colorless"],
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [{ type: "Psychic", value: "-20" }],

	retreat: 2,

	variants: [
		{
			type: "normal",
			thirdParty: {
				tcgplayer: 601917,
				cardmarket: 552734,
			},
		},
	],
	rarity: "Promo",
	dexId: [679],
}

export default card
