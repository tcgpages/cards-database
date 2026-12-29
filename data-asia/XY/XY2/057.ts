import { Card } from "../../../interfaces"
import Set from "../XY2"

const card: Card = {
	set: Set,
	name: { ja: "ドラミドロ" },
	illustrator: "5ban Graphics",
	category: "Pokemon",
	hp: 100,
	types: ["Dragon"],

	description: { ja: "タンカーの 船体を 腐らせる 猛毒を 縄張りに 入りこんだ ものに 見境なく 吐きかける。" },
	stage: "Stage1",
	evolveFrom: { ja: "クズモー" },

	abilities: [
		{
			type: "Ability",
			name: { ja: "どくのけっかい" },
			effect: { ja: "このポケモンがいるかぎり、相手のどくのポケモンは、にげられない。" },
		},
	],

	attacks: [
		{
			name: { ja: "どくをはく" },
			damage: 60,
			cost: ["Water", "Psychic", "Colorless"],
			effect: { ja: "コインを1回投げオモテなら、相手のバトルポケモンをどくにする。" },
		},
	],

	weaknesses: [{ type: "Fairy", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 564360,
				tcgplayer: 603340,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 564360 },
		},
	],
	rarity: "Uncommon",
	dexId: [691],
}

export default card
