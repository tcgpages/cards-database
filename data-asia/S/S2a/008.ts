import { Card } from "../../../interfaces"
import Set from "../S2a"

const card: Card = {
	set: Set,
	name: { ja: "アマージョ" },
	illustrator: "so-taro",
	category: "Pokemon",
	hp: 150,
	types: ["Grass"],

	description: { ja: "すらりと 伸びた 脚と 残忍な 心を もち 恐れられている。 敵を 容赦なく 踏みにじる。" },
	stage: "Stage2",
	evolveFrom: { ja: "アママイコ" },

	attacks: [
		{
			name: { ja: "パワーウィップ" },
			cost: ["Colorless"],
			effect: { ja: "相手のポケモン1匹に、このポケモンについているエネルギーの数×20ダメージ。［ベンチは弱点・抵抗力を計算しない。］" },
		},
		{
			name: { ja: "おあずけキック" },
			damage: 100,
			cost: ["Grass", "Colorless"],
			effect: { ja: "のぞむなら、相手のバトルポケモンについているエネルギーを1個選び、相手の手札にもどす。" },
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "normal",
			thirdParty: { tcgplayer: 570281 },
		},
	],
	regulationMark: "D",
	rarity: "Uncommon",
	dexId: [763],
}

export default card
