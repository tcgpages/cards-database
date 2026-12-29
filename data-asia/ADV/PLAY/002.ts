import { Card } from "../../../interfaces"
import Set from "../PLAY"

const card: Card = {
	set: Set,
	name: { ja: "レジロックex" },
	illustrator: "Hikaru Koike",
	category: "Pokemon",
	hp: 110,
	types: ["Fighting"],
	stage: "Basic",
	suffix: "ex",

	attacks: [
		{
			name: { ja: "じこしゅうふく" },
			cost: ["Colorless"],
		},
		{
			name: { ja: "がんてつおとし" },
			damage: "40+",
			cost: ["Fighting", "Fighting", "Colorless"],
			effect: { ja: "自分の場に「レジスチルex」がいるなら、20ダメージを追加する。" },
		},
	],

	weaknesses: [{ type: "Water", value: "×2" }],
	resistances: [],

	retreat: 3,

	variants: [
		{
			type: "holo",
			foil: "cosmos",
			thirdParty: {
				tcgplayer: 613910,
				cardmarket: 570929,
			},
		},
	],
	rarity: "Promo",
	dexId: [377],
}

export default card
