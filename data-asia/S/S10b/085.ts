import { Card } from "../../../interfaces"
import Set from "../S10b"

const card: Card = {
	set: Set,
	name: { ja: "メルメタルVMAX" },
	illustrator: "PLANETA Tsuji",
	category: "Pokemon",
	hp: 330,
	types: ["Metal"],
	stage: "VMAX",
	evolveFrom: { ja: "メルメタルV" },

	attacks: [
		{
			name: { ja: "キョダイパンツァー" },
			damage: "160+",
			cost: ["Metal", "Metal", "Metal"],
			effect: { ja: "このワザを使うためのエネルギーより、多くついている鋼エネルギーの数×60ダメージ追加。追加できるダメージは鋼エネルギー2個ぶんまで。" },
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [{ type: "Grass", value: "-30" }],

	retreat: 4,

	variants: [
		{
			type: "holo",
			thirdParty: { tcgplayer: 576705 },
		},
	],
	regulationMark: "F",
	rarity: "Hyper rare",
	dexId: [809],
}

export default card
