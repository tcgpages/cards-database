import { Card } from "../../../interfaces"
import Set from "../Pt1"

const card: Card = {
	set: Set,
	name: { ja: "ジュペッタ" },
	illustrator: "Tomokazu Komiya",
	category: "Pokemon",
	hp: 90,
	types: ["Psychic"],
	stage: "Stage1",
	evolveFrom: { ja: "カゲボウズ" },
	level: 48,

	abilities: [
		{
			type: "Poke-POWER",
			name: { ja: "かんしゃく" },
			effect: {
				ja: "自分の番に1回使える。自分の手札を好きなだけトラッシュし、トラッシュした手札の枚数ぶんのダメージカウンターを、このポケモンにのせる。このパワーは、このポケモンが特殊状態なら使えない。",
			},
		},
	],

	attacks: [
		{
			name: { ja: "ダークスイッチ" },
			cost: ["Psychic"],
			effect: { ja: "自分のエネルギーを1個トラッシュし、自分と相手のダメージカウンターを、すべてのせ替える。（相手がワザの効果を受けないなら、このワザは失敗。）" },
		},
		{
			name: { ja: "ひとりぼっち" },
			damage: "30+",
			cost: ["Psychic", "Colorless"],
			effect: { ja: "のぞむなら、相手プレイヤーに自分の手札を見せてよい。その中に「ポケモン」がないなら、30ダメージを追加。" },
		},
	],

	weaknesses: [{ type: "Darkness", value: "+20" }],
	resistances: [{ type: "Colorless", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: { cardmarket: 678635 },
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 678635 },
		},
	],
	rarity: "Rare",
	dexId: [354],
}

export default card
