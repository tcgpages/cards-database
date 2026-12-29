import { Card } from "../../../interfaces"
import Set from "../ADV-P"

const card: Card = {
	set: Set,
	name: { ja: "アーマルドex" },
	illustrator: "Hikaru Koike",
	category: "Pokemon",
	hp: 160,
	types: ["Fighting"],
	stage: "Stage2",
	evolveFrom: { ja: "アノプス" },
	suffix: "ex",

	attacks: [
		{
			name: { ja: "ダブルブレード" },
			cost: ["Fighting", "Colorless"],
			effect: { ja: "相手のバトルポケモン全員に、それぞれ30ダメージ。" },
		},
		{
			name: { ja: "マッハクロー" },
			damage: 80,
			cost: ["Fighting", "Fighting", "Colorless", "Colorless", "Colorless"],
			effect: { ja: "このワザは、相手の抵抗力に関係なく、ダメージを与える。" },
		},
	],

	weaknesses: [{ type: "Grass", value: "×2" }, { type: "Water", value: "×2" }],
	resistances: [],

	retreat: 3,

	variants: [
		{
			type: "normal",
			thirdParty: {
				tcgplayer: 613588,
				cardmarket: 571000,
			},
		},
	],
	rarity: "Promo",
	dexId: [348],
}

export default card
