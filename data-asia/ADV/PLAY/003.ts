import { Card } from "../../../interfaces"
import Set from "../PLAY"

const card: Card = {
	set: Set,
	name: { ja: "レジスチルex" },
	illustrator: "Hikaru Koike",
	category: "Pokemon",
	hp: 90,
	types: ["Metal"],
	stage: "Basic",
	suffix: "ex",

	attacks: [
		{
			name: { ja: "ぼうがいでんぱ" },
			damage: 10,
			cost: ["Colorless"],
		},
		{
			name: { ja: "かくさんレーザー" },
			cost: ["Metal", "Metal", "Colorless"],
			effect: { ja: "相手のポケモン全員に、それぞれ20ダメージ。" },
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "holo",
			foil: "cosmos",
			thirdParty: {
				tcgplayer: 613911,
				cardmarket: 570930,
			},
		},
	],
	rarity: "Promo",
	dexId: [379],
}

export default card
