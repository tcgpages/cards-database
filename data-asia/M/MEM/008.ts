import { Card } from "../../../interfaces"
import Set from "../MEM"

const card: Card = {
	set: Set,
	name: { ja: "オリーヴァ" },
	illustrator: "Aliya Chen",
	category: "Pokemon",
	hp: 150,
	types: ["Grass"],

	description: { ja: "芳醇で 香り高い オイルを 岩石をも 砕く 勢いで 発射し 敵を 撃退する。" },
	stage: "Stage2",
	evolveFrom: { ja: "オリーニョ" },

	abilities: [
		{
			type: "Ability",
			name: { ja: "オイルスリップ" },
			effect: { ja: "自分の番に1回使える。相手のバトルポケモンをベンチポケモンと入れ替える。［バトル場に出すポケモンは相手が選ぶ。］" },
		},
	],

	attacks: [
		{
			name: { ja: "メガドレイン" },
			damage: 100,
			cost: ["Grass", "Colorless"],
			effect: { ja: "このポケモンのHPを「30」回復する。" },
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "normal",
			thirdParty: { tcgplayer: 709148 },
		},
	],
	regulationMark: "J",
	rarity: "None",
	dexId: [930],
}

export default card
