import { Card } from "../../../interfaces"
import Set from "../L-P"

const card: Card = {
	set: Set,
	name: { ja: "ツボツボ" },
	illustrator: "match",
	category: "Pokemon",
	hp: 60,
	types: ["Fighting"],

	description: { ja: "こうらに きのみを たくわえている。 おそわれないように いわの したに こもって じっとしている。" },
	stage: "Basic",

	abilities: [
		{
			type: "Poke-BODY",
			name: { ja: "はっこうえき" },
			effect: { ja: "手札のエネルギーをこのポケモンに1枚つけるたび、自分の山札からカードを1枚引く。" },
		},
	],

	attacks: [
		{
			name: { ja: "ツボあたり" },
			damage: 20,
			cost: ["Grass", "Colorless"],
			effect: { ja: "コインを1回投げオモテなら、次の相手の番、このポケモンはワザのダメージを受けない。" },
		},
	],

	weaknesses: [{ type: "Water", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "holo",
			foil: "cosmos",
			thirdParty: {
				tcgplayer: 608606,
				cardmarket: 566207,
			},
		},
	],
	rarity: "Promo",
	dexId: [213],
}

export default card
