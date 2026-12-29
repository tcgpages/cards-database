import { Card } from "../../../interfaces"
import Set from "../P"

const card: Card = {
	set: Set,
	name: { ja: "リザードン" },
	illustrator: "Atsuko Nishida",
	category: "Pokemon",
	hp: 100,
	types: ["Fire"],
	stage: "Stage2",
	evolveFrom: { ja: "リザード" },

	attacks: [
		{
			name: { ja: "テールスマッシュ" },
			damage: 40,
			cost: ["Colorless"],
			effect: { ja: "コインを1回投げ、「うら」なら、このワザは失敗する。" },
		},
		{
			name: { ja: "かえんほうしゃ" },
			damage: 60,
			cost: ["Fire", "Fire", "Colorless"],
			effect: { ja: "自分についている「炎」エネルギーカードを、1枚トラッシュする。" },
		},
	],

	weaknesses: [{ type: "Water", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "holo",
			foil: "cosmos",
			thirdParty: {
				tcgplayer: 613703,
				cardmarket: 571197,
			},
		},
	],
	rarity: "Promo",
	dexId: [6],
}

export default card
