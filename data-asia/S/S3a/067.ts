import { Card } from "../../../interfaces"
import Set from "../S3a"

const card: Card = {
	set: Set,
	name: { ja: "モーモーチーズ" },
	illustrator: "5ban Graphics",
	category: "Trainer",
	trainerType: "Item",

	effect: { ja: "エネルギーがついている自分のポケモンを2匹まで選び、HPをそれぞれ「30」回復する。" },

	variants: [
		{
			type: "normal",
			thirdParty: { tcgplayer: 571954 },
		},
	],
	regulationMark: "D",
	rarity: "Uncommon",
}

export default card
