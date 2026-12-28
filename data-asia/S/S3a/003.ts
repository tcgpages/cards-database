import { Card } from "../../../interfaces"
import Set from "../S3a"

const card: Card = {
	set: Set,
	name: { ja: "スピアー" },
	illustrator: "KEIICHIRO ITO",
	category: "Pokemon",
	hp: 130,
	types: ["Grass"],

	description: { ja: "集団で 現れることもある。 猛スピードで 飛び回り お尻の 毒針で 刺しまくる。" },
	stage: "Stage2",
	evolveFrom: { ja: "コクーン" },

	abilities: [
		{
			type: "Ability",
			name: { ja: "しんしゅつきぼつ" },
			effect: { ja: "自分の番に、自分の手札がこのカード1枚だけなら、1回使える。このカードをベンチに出す。その後、自分の山札を3枚引く。" },
		},
	],

	attacks: [
		{
			name: { ja: "するどいはり" },
			damage: 120,
			cost: ["Grass", "Colorless"],
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [],

	retreat: 0,

	variants: [
		{
			type: "normal",
			thirdParty: { tcgplayer: 571917 },
		},
	],
	regulationMark: "D",
	rarity: "Uncommon",
	dexId: [15],
}

export default card
