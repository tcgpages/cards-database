import { Card } from "../../../interfaces"
import Set from "../SVI"

const card: Card = {
	set: Set,
	name: { ja: "ジラーチ" },
	illustrator: "Kuroimori",
	category: "Pokemon",
	hp: 80,
	types: ["Metal"],

	description: { ja: "１０００年間で ７日だけ  目を 覚まし どんな 願い事でも  かなえる 力を 使うという。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "みなぎるねがい" },
			cost: ["Colorless"],
			effect: { ja: "自分のトラッシュから基本エネルギーを1枚選び、ベンチポケモンにつける。" },
		},
		{
			name: { ja: "ビンタ" },
			damage: 30,
			cost: ["Metal", "Colorless"],
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [{ type: "Grass", value: "-30" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: { cardmarket: 761059 },
		},
	],
	regulationMark: "H",
	rarity: "None",
	dexId: [385],
}

export default card
