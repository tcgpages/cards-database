import { Card } from "../../../interfaces"
import Set from "../XY-P"

const card: Card = {
	set: Set,
	name: { ja: "とりかえっこプリーズ!" },
	illustrator: "Imakuni?",
	category: "Trainer",
	trainerType: "Supporter",

	effect: {
		ja: "相手プレイヤーの手札を見て、カードを1枚えらぶ。次に、相手プレイヤーにあなたの手札を見せ、カードを1枚えらばせる。そして、お互いがえらんだカードを交換してよいかどうか、相手にたずねる。\nオーケーなら、カードを交換して、それぞれの手札にくわえる。\nオーケーでないなら、交換はおこらず、あなたは山札からカードを2枚引く。(このカードは、お互いに手札が1枚以上ある時だけ、使える)\n(このカードは、公式大会では使えない。)",
	},

	variants: [
		{
			type: "normal",
			thirdParty: {
				tcgplayer: 602186,
				cardmarket: 554128,
			},
		},
	],
	rarity: "Promo",
}

export default card
