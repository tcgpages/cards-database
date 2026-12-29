import { Card } from "../../../interfaces"
import Set from "../L3"

const card: Card = {
	set: Set,
	name: { ja: "メガヤンマ" },
	illustrator: "Naoyo Kimura",
	category: "Pokemon",
	hp: 90,
	types: ["Grass"],

	description: { ja: "はばたく ちからが とても つよく ちからづよく とびたつ ときは まわりの たいぼくを なぎたおす。" },
	stage: "Stage1",
	evolveFrom: { ja: "ヤンヤンマ" },

	attacks: [
		{
			name: { ja: "つきぬける" },
			damage: 20,
			cost: ["Grass"],
			effect: { ja: "相手のベンチポケモン1匹にも、10ダメージ。［ベンチへのダメージは弱点・抵抗力の計算をしない。］" },
		},
		{
			name: { ja: "とんぼがえり" },
			damage: 50,
			cost: ["Grass", "Colorless", "Colorless"],
			effect: { ja: "このポケモンを、自分のベンチポケモンと入れ替える。" },
		},
	],

	weaknesses: [{ type: "Lightning", value: "×2" }],
	resistances: [{ type: "Fighting", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 668789,
				tcgplayer: 608381,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 668789 },
		},
		{
			type: "reverse",
			stamp: ["1st-edition"],
			foil: "mirror",
			thirdParty: { cardmarket: 668789 },
		},
		{
			type: "reverse",
			foil: "mirror",
			thirdParty: { cardmarket: 668789 },
		},
	],
	rarity: "Uncommon",
	dexId: [469],
}

export default card
