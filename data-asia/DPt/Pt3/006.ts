import { Card } from "../../../interfaces"
import Set from "../Pt3"

const card: Card = {
	set: Set,
	name: { ja: "パラセクト" },
	illustrator: "Kagemaru Himeno",
	category: "Pokemon",
	hp: 80,
	types: ["Grass"],
	stage: "Stage1",
	evolveFrom: { ja: "パラス" },
	level: 33,

	attacks: [
		{
			name: { ja: "えいようほきゅう" },
			cost: ["Colorless"],
			effect: { ja: "自分の山札の草エネルギーを2枚まで選び、自分のポケモンに好きなようにつける。その後、山札を切る。" },
		},
		{
			name: { ja: "じゅくすいほうし" },
			damage: 40,
			cost: ["Grass", "Grass", "Colorless"],
			effect: { ja: "相手をねむりにする。ポケモンチェックのとき、このねむりで投げるコインの数は2回になり、すべてオモテが出ないとねむりから回復しない。" },
		},
	],

	weaknesses: [{ type: "Fire", value: "+20" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 677528,
				tcgplayer: 607425,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 677528 },
		},
	],
	rarity: "Rare",
	dexId: [47],
}

export default card
