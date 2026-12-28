import { Card } from "../../../interfaces"
import Set from "../M7"

const card: Card = {
	set: Set,
	name: { ja: "ミミズズ" },
	illustrator: "Yuriko Akase",
	category: "Pokemon",
	hp: 150,
	types: ["Metal"],

	description: { ja: "乾燥した 砂地に 棲んでいる。 土の中の 鉄分を 食べて 金属の 体を 保っている。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "もぐってほきゅう" },
			cost: ["Metal"],
			effect: { ja: "このポケモンをベンチポケモンと入れ替える。その後、自分のトラッシュから「基本鋼エネルギー」を1枚選び、このポケモンにつける。" },
		},
		{
			name: { ja: "スマッシュヘッド" },
			damage: 130,
			cost: ["Metal", "Metal", "Metal"],
			effect: { ja: "このポケモンについているエネルギーを2個選び、トラッシュする。" },
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [{ type: "Grass", value: "-30" }],

	retreat: 4,

	variants: [
		{
			type: "normal",
			thirdParty: { tcgplayer: 735227 },
		},
	],
	regulationMark: "J",
	rarity: "Common",
	dexId: [968],
}

export default card
