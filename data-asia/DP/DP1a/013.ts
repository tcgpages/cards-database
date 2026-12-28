import { Card } from "../../../interfaces"
import Set from "../DP1a"

const card: Card = {
	set: Set,
	name: { ja: "ドダイトス" },
	illustrator: "Masahiko Ishii",
	category: "Pokemon",
	hp: 140,
	types: ["Grass"],

	description: { ja: "ちいさな ポケモンたちが あつまり うごかない ドダイトスの せなかで すづくりを はじめることがある。" },
	stage: "Stage2",
	evolveFrom: { ja: "ハヤシガメ" },
	level: 45,

	attacks: [
		{
			name: { ja: "のしかかり" },
			damage: 30,
			cost: ["Colorless", "Colorless", "Colorless"],
			effect: { ja: "コインを1回投げオモテなら、相手をマヒにする。" },
		},
		{
			name: { ja: "リーフストーム" },
			damage: 60,
			cost: ["Grass", "Grass", "Colorless", "Colorless"],
			effect: { ja: "自分の草ポケモン全員から、ダメージカウンターをそれぞれ2個ずつとる。" },
		},
	],

	weaknesses: [{ type: "Fire", value: "+30" }],
	resistances: [],

	retreat: 4,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
		},
		{ type: "holo" },
	],
	rarity: "Holo Rare",
	dexId: [389],
}

export default card
