import { Card } from "../../../interfaces"
import Set from "../S1H"

const card: Card = {
	set: Set,
	name: { ja: "エースバーン" },
	illustrator: "Kouki Saitou",
	category: "Pokemon",
	hp: 170,
	types: ["Fire"],

	description: { ja: "攻守に 優れ 応援されると さらに 燃えるが スタンドプレイに 走り ピンチを 招くこともある。" },
	stage: "Stage2",
	evolveFrom: { ja: "ラビフット" },

	abilities: [
		{
			type: "Ability",
			name: { ja: "リベロ" },
			effect: { ja: "自分の番に、このポケモンがベンチからバトル場に出たとき、1回使える。自分のトラッシュから炎エネルギーを2枚まで選び、このポケモンにつける。" },
		},
	],

	attacks: [
		{
			name: { ja: "フレアストライカー" },
			damage: 190,
			cost: ["Fire", "Fire", "Colorless"],
			effect: { ja: "このポケモンについているエネルギーを2個選び、トラッシュする。" },
		},
	],

	weaknesses: [{ type: "Water", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "holo",
			thirdParty: { tcgplayer: 568442 },
		},
	],
	regulationMark: "D",
	rarity: "Rare",
	dexId: [815],
}

export default card
