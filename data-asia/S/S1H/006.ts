import { Card } from "../../../interfaces"
import Set from "../S1H"

const card: Card = {
	set: Set,
	name: { ja: "コータスV" },
	illustrator: "Ayaka Yoshida",
	category: "Pokemon",
	hp: 210,
	types: ["Fire"],
	stage: "Basic",
	suffix: "V",

	attacks: [
		{
			name: { ja: "かえんばしら" },
			damage: "90+",
			cost: ["Fire", "Fire", "Colorless"],
			effect: { ja: "自分の山札を上から1枚トラッシュし、そのカードが炎エネルギーなら、90ダメージ追加。" },
		},
		{
			name: { ja: "スチームクラッシュ" },
			damage: 120,
			cost: ["Fire", "Fire", "Fire", "Colorless"],
			effect: { ja: "相手のバトルポケモンについているエネルギーを2個選び、トラッシュする。" },
		},
	],

	weaknesses: [{ type: "Water", value: "×2" }],
	resistances: [],

	retreat: 4,

	variants: [
		{
			type: "holo",
			thirdParty: { tcgplayer: 568505 },
		},
	],
	regulationMark: "D",
	rarity: "Holo Rare V",
	dexId: [324],
}

export default card
