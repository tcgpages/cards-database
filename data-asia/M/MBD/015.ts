import { Card } from "../../../interfaces"
import Set from "../MBD"

const card: Card = {
	set: Set,
	name: { ja: "ワンダーパッチ" },
	illustrator: "Studio Bora Inc.",
	category: "Trainer",
	trainerType: "Item",

	effect: { ja: "自分のトラッシュから「基本超エネルギー」を1枚選び、ベンチの超ポケモンにつける。" },

	variants: [
		{
			type: "normal",
			thirdParty: { tcgplayer: 660160 },
		},
	],
	regulationMark: "I",
	rarity: "None",
}

export default card
