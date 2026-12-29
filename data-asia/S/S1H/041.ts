import { Card } from "../../../interfaces"
import Set from "../S1H"

const card: Card = {
	set: Set,
	name: { ja: "キリキザン" },
	illustrator: "kawayoo",
	category: "Pokemon",
	hp: 120,
	types: ["Metal"],

	description: { ja: "刃を 研ぐ 石が ある 場所を めぐって オノンドと 激しい 争いを 繰りひろげる。" },
	stage: "Stage1",
	evolveFrom: { ja: "コマタナ" },

	attacks: [
		{
			name: { ja: "とつげきしれい" },
			damage: "30+",
			cost: ["Colorless"],
			effect: { ja: "自分のベンチの「コマタナ」の数×30ダメージ追加。" },
		},
		{
			name: { ja: "スライスブレード" },
			damage: 60,
			cost: ["Metal", "Colorless"],
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [{ type: "Grass", value: "-30" }],

	retreat: 2,

	variants: [
		{
			type: "normal",
			thirdParty: { tcgplayer: 568438 },
		},
	],
	regulationMark: "D",
	rarity: "Common",
	dexId: [625],
}

export default card
