import { Card } from "../../../interfaces"
import Set from "../M7"

const card: Card = {
	set: Set,
	name: { ja: "ブロロローム" },
	illustrator: "Hachinana",
	category: "Pokemon",
	hp: 140,
	types: ["Metal"],

	description: { ja: "排気音で 激しく 威嚇する。 円筒形の 口から べろを 出して 毒液を まき散らす。" },
	stage: "Stage1",
	evolveFrom: { ja: "ブロロン" },

	attacks: [
		{
			name: { ja: "ガスでつつむ" },
			damage: 30,
			cost: ["Metal"],
		},
		{
			name: { ja: "ロングドライブ" },
			damage: 100,
			cost: ["Metal", "Metal", "Metal"],
			effect: { ja: "このポケモンについているエネルギーをすべてトラッシュし、相手のベンチポケモン1匹にも、100ダメージ。［ベンチは弱点・抵抗力を計算しない。］" },
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [{ type: "Grass", value: "-30" }],

	retreat: 2,

	variants: [
		{
			type: "holo",
			thirdParty: { tcgplayer: 735226 },
		},
	],
	regulationMark: "J",
	rarity: "Rare",
	dexId: [966],
}

export default card
