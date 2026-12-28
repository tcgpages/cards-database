import { Card } from "../../../interfaces"
import Set from "../XY-P"

const card: Card = {
	set: Set,
	name: { ja: "レントラーBREAK" },
	illustrator: "5ban Graphics",
	category: "Pokemon",
	hp: 170,
	types: ["Lightning"],
	stage: "BREAK",
	evolveFrom: { ja: "レントラー" },

	attacks: [
		{
			name: { ja: "ワイルドラッシュ" },
			damage: "130+",
			cost: ["Lightning", "Lightning", "Colorless", "Colorless"],
			effect: { ja: "ウラが出るまでコインを投げ、オモテの数×40ダメージを追加。" },
		},
	],

	variants: [
		{
			type: "holo",
			thirdParty: {
				tcgplayer: 602085,
				cardmarket: 553613,
			},
		},
	],
	rarity: "Promo",
	dexId: [405],
}

export default card
