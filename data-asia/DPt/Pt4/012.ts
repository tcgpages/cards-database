import { Card } from "../../../interfaces"
import Set from "../Pt4"

const card: Card = {
	set: Set,
	name: { ja: "ガーメイル" },
	illustrator: "Kagemaru Himeno",
	category: "Pokemon",
	hp: 90,
	types: ["Grass"],
	stage: "Stage1",
	evolveFrom: { ja: "ミノムッチ" },
	level: 43,

	attacks: [
		{
			name: { ja: "ミノまつり" },
			cost: [],
			effect: { ja: "自分の山札から、「ミノムッチ」または「ミノマダム」を合計3枚まで選び、相手プレイヤーに見せてから、手札に加える。その後、山札を切る。" },
		},
		{
			name: { ja: "エネアシスト" },
			damage: 30,
			cost: ["Colorless"],
			effect: { ja: "自分のトラッシュの基本エネルギーを1枚、自分のベンチポケモンにつける。" },
		},
	],

	weaknesses: [{ type: "Fire", value: "+20" }],
	resistances: [{ type: "Fighting", value: "-20" }],

	retreat: 0,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 676145,
				tcgplayer: 607697,
			},
		},
		{
			type: "holo",
			thirdParty: { cardmarket: 676145 },
		},
	],
	rarity: "Holo Rare",
	dexId: [414],
}

export default card
