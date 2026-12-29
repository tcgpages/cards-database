import { Card } from "../../../interfaces"
import Set from "../S7R"

const card: Card = {
	set: Set,
	name: { ja: "サナ" },
	illustrator: "Yuu Nishida",
	category: "Trainer",
	trainerType: "Supporter",

	effect: { ja: "自分の手札をすべて山札にもどして切る。その後、山札を5枚引く。" },

	variants: [
		{
			type: "holo",
			thirdParty: { tcgplayer: 569496 },
		},
	],
	regulationMark: "E",
	rarity: "Hyper rare",
}

export default card
