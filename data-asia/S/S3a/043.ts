import { Card } from "../../../interfaces"
import Set from "../S3a"

const card: Card = {
	set: Set,
	name: { ja: "セキタンザンVMAX" },
	illustrator: "5ban Graphics",
	category: "Pokemon",
	hp: 330,
	types: ["Fighting"],
	stage: "VMAX",
	evolveFrom: { ja: "セキタンザンV" },

	attacks: [
		{
			name: { ja: "ふんかだん" },
			damage: "40+",
			cost: ["Fighting"],
			effect: { ja: "自分の山札を上から1枚トラッシュし、そのカードがエネルギーなら、90ダメージ追加。その後、トラッシュしたエネルギーをこのポケモンにつける。" },
		},
		{
			name: { ja: "キョダイガンセキ" },
			damage: 240,
			cost: ["Fighting", "Fighting", "Fighting", "Colorless"],
		},
	],

	weaknesses: [{ type: "Grass", value: "×2" }],
	resistances: [],

	retreat: 4,

	variants: [
		{
			type: "holo",
			thirdParty: { tcgplayer: 571926 },
		},
	],
	regulationMark: "D",
	rarity: "Holo Rare VMAX",
	dexId: [839],
}

export default card
