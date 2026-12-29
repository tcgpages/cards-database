import { Card } from "../../../interfaces"
import Set from "../Pt2"

const card: Card = {
	set: Set,
	name: { ja: "リーフィア" },
	illustrator: "Suwama Chiaki",
	category: "Pokemon",
	hp: 90,
	types: ["Grass"],
	stage: "Stage1",
	evolveFrom: { ja: "イーブイ" },
	level: 49,

	abilities: [
		{
			type: "Poke-BODY",
			name: { ja: "エナジーリフレッシュ" },
			effect: { ja: "このポケモンがバトル場にいるかぎり、自分のポケモンに手札からエネルギーをつけるたび、そのポケモンのダメージカウンターを2個とる。" },
		},
	],

	attacks: [
		{
			name: { ja: "エネプラス" },
			damage: 40,
			cost: ["Grass", "Colorless"],
			effect: { ja: "自分の手札の基本エネルギーを1枚、自分のポケモンにつける。" },
		},
		{
			name: { ja: "アロマスリープ" },
			damage: 60,
			cost: ["Grass", "Colorless", "Colorless"],
			effect: { ja: "相手をねむりにする。" },
		},
	],

	weaknesses: [{ type: "Fire", value: "+20" }],
	resistances: [{ type: "Water", value: "-20" }],

	retreat: 2,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 678088,
				tcgplayer: 607191,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 678088,
				tcgplayer: 607191,
			},
		},
	],
	rarity: "Rare",
	dexId: [470],
}

export default card
