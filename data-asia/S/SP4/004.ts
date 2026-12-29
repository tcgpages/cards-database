import { Card } from "../../../interfaces"
import Set from "../SP4"

const card: Card = {
	set: Set,
	name: { ja: "エーフィVMAX" },
	illustrator: "5ban Graphics",
	category: "Pokemon",
	hp: 310,
	types: ["Psychic"],
	stage: "VMAX",
	evolveFrom: { ja: "エーフィV" },

	abilities: [
		{
			type: "Ability",
			name: { ja: "たいようのけいじ" },
			effect: { ja: "このポケモンがいるかぎり、エネルギーがついている自分のポケモン全員は、相手のポケモンが使うワザの効果を受けない。（すでに受けている効果は、なくならない。）" },
		},
	],

	attacks: [
		{
			name: { ja: "ダイサイコ" },
			damage: "60×",
			cost: ["Psychic", "Colorless", "Colorless"],
			effect: { ja: "相手の場のポケモンについているエネルギーの数×60ダメージ。" },
		},
	],

	weaknesses: [{ type: "Darkness", value: "×2" }],
	resistances: [{ type: "Fighting", value: "-30" }],

	retreat: 2,

	variants: [
		{
			type: "holo",
			thirdParty: {
				cardmarket: 564180,
				tcgplayer: 594233,
			},
		},
	],
	regulationMark: "E",
	rarity: "None",
	dexId: [196],
}

export default card
