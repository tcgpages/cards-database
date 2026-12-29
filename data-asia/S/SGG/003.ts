import { Card } from "../../../interfaces"
import Set from "../SGG"

const card: Card = {
	set: Set,
	name: { ja: "クロバットV" },
	illustrator: "PLANETA Mochizuki",
	category: "Pokemon",
	hp: 180,
	types: ["Darkness"],
	stage: "Basic",
	suffix: "V",

	abilities: [
		{
			type: "Ability",
			name: { ja: "ナイトアセット" },
			effect: {
				ja: "自分の番に、このカードを手札からベンチに出したとき、1回使える。自分の手札が6枚になるように、山札を引く。この番、すでに別の「ナイトアセット」を使っていたなら、この特性は使えない。",
			},
		},
	],

	attacks: [
		{
			name: { ja: "どくのキバ" },
			damage: 70,
			cost: ["Darkness", "Colorless"],
			effect: { ja: "相手のバトルポケモンをどくにする。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "holo",
			thirdParty: {
				cardmarket: 564240,
				tcgplayer: 593914,
			},
		},
	],
	regulationMark: "D",
	rarity: "None",
	dexId: [169],
}

export default card
