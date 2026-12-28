import { Card } from "../../../interfaces"
import Set from "../S10b"

const card: Card = {
	set: Set,
	name: { ja: "スパーク" },
	illustrator: "Naoki Saito",
	category: "Trainer",
	trainerType: "Supporter",

	effect: { ja: "自分の山札を2枚引く。その後、コインを1回投げオモテなら、自分のトラッシュから雷エネルギーを1枚選び、ベンチポケモンにつける。" },

	variants: [
		{
			type: "holo",
			thirdParty: { tcgplayer: 576737 },
		},
	],
	regulationMark: "F",
	rarity: "Ultra Rare",
}

export default card
