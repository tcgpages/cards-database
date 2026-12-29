import { Card } from "../../../interfaces"
import Set from "../S6a"

const card: Card = {
	set: Set,
	name: { ja: "アロマなおねえさん" },
	illustrator: "En Morikura",
	category: "Trainer",
	trainerType: "Supporter",

	effect: { ja: "自分の山札を2枚引く。その後、自分のバトルポケモンの特殊状態をすべて回復する。" },

	variants: [
		{
			type: "holo",
			thirdParty: { tcgplayer: 570548 },
		},
	],
	regulationMark: "E",
	rarity: "Ultra Rare",
}

export default card
