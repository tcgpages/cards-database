import { Card } from "../../../interfaces"
import Set from "../S10b"

const card: Card = {
	set: Set,
	name: { ja: "ふかそうち" },
	illustrator: "sadaji",
	category: "Trainer",
	trainerType: "Item",

	effect: {
		ja: "コインを1回投げオモテなら、自分の山札からたねポケモンを1枚選び、ベンチに出す。そして山札を切る。ウラなら、この「ふかそうち」はトラッシュせずに、山札の下にもどす。",
	},

	variants: [
		{
			type: "holo",
			thirdParty: { tcgplayer: 576691 },
		},
	],
	regulationMark: "F",
	rarity: "Secret Rare",
}

export default card
