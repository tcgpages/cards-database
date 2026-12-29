import { Card } from "../../../interfaces"
import Set from "../S8a-P"

const card: Card = {
	set: Set,
	name: { ja: "ピィ" },
	illustrator: "Kagemaru Himeno",
	category: "Pokemon",
	hp: 30,
	types: ["Colorless"],

	description: { ja: "お星さまのようなシルエット。その姿から、流れ星に乗ってやって来ると信じられている。" },
	stage: "Baby",
	level: "6",

	attacks: [
		{
			name: { ja: "ピピピ" },
			cost: ["Colorless"],
			effect: { ja: "自分の手札をすべて山札にもどし、その山札をよく切る。その後、山札からカードを7枚引いて、手札にする。" },
		},
	],

	weaknesses: [],
	resistances: [],

	retreat: 0,

	variants: [
		{
			type: "holo",
			stamp: ["25th-celebration"],
			thirdParty: { tcgplayer: 594623 },
		},
	],
	rarity: "Classic Collection",
	dexId: [173],
}

export default card
