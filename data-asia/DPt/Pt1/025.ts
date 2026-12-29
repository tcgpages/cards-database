import { Card } from "../../../interfaces"
import Set from "../Pt1"

const card: Card = {
	set: Set,
	name: { ja: "カメックス" },
	illustrator: "Kagemaru Himeno",
	category: "Pokemon",
	hp: 130,
	types: ["Water"],
	stage: "Stage2",
	evolveFrom: { ja: "カメール" },
	level: 60,

	abilities: [
		{
			type: "Poke-POWER",
			name: { ja: "いどほり" },
			effect: {
				ja: "自分の番に1回使える。自分の山札のカードを上から3枚見て、その中の水エネルギーを好きなだけ選び、自分のポケモンに好きなようにつける。その後、残りのカードをトラッシュ。このパワーは、このポケモンが特殊状態なら使えない。",
			},
		},
	],

	attacks: [
		{
			name: { ja: "アクアプレス" },
			damage: "20+",
			cost: ["Water", "Colorless"],
			effect: { ja: "おたがいの場の水エネルギーの合計×10ダメージを追加。" },
		},
		{
			name: { ja: "ダブルランチャー" },
			cost: ["Water", "Water", "Colorless", "Colorless"],
			effect: { ja: "自分の水エネルギーを2個トラッシュし、相手のベンチポケモン2匹に、それぞれ60ダメージ。次の自分の番、自分は「ダブルランチャー」を使えない。" },
		},
	],

	weaknesses: [{ type: "Lightning", value: "+30" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 678607,
				tcgplayer: 607050,
			},
		},
		{
			type: "holo",
			thirdParty: {
				cardmarket: 678607,
				tcgplayer: 607050,
			},
		},
	],
	rarity: "Holo Rare",
	dexId: [9],
}

export default card
