import { Card } from "../../../interfaces"
import Set from "../DP3"

const card: Card = {
	set: Set,
	name: { ja: "ニドリーノ" },
	illustrator: "Naoyo Kimura",
	category: "Pokemon",
	hp: 80,
	types: ["Psychic"],

	description: { ja: "きしょうが あらい ポケモン。 あいてに つきさした しょうげきで ツノから もうどくが にじみでる。" },
	stage: "Stage1",
	evolveFrom: { ja: "ニドラン♂" },
	level: 28,

	attacks: [
		{
			name: { ja: "きあいドリル" },
			damage: 20,
			cost: ["Colorless", "Colorless"],
			effect: { ja: "次の自分の番、自分が使うワザの、相手のバトルポケモンに与えるダメージは、すべて「+20」される。" },
		},
		{
			name: { ja: "どくのつの" },
			damage: 40,
			cost: ["Psychic", "Colorless", "Colorless"],
			effect: { ja: "相手をどくにする。" },
		},
	],

	weaknesses: [{ type: "Psychic", value: "+20" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 698824,
				tcgplayer: 605947,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 698824,
				tcgplayer: 605947,
			},
		},
	],
	rarity: "Uncommon",
	dexId: [33],
}

export default card
