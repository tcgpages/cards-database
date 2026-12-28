import { Card } from "../../../interfaces"
import Set from "../Pt2"

const card: Card = {
	set: Set,
	name: { ja: "フライゴン" },
	illustrator: "Kouki Saitou",
	category: "Pokemon",
	hp: 120,
	types: ["Colorless"],
	stage: "Stage2",
	evolveFrom: { ja: "ビブラーバ" },
	level: 65,

	abilities: [
		{
			type: "Poke-BODY",
			name: { ja: "レインボーフロート" },
			effect: { ja: "このポケモンについている基本エネルギーと同じタイプの自分のポケモン全員は、にげるエネルギーが、すべてなくなる。" },
		},
	],

	attacks: [
		{
			name: { ja: "すなのかべ" },
			damage: 40,
			cost: ["Colorless", "Colorless"],
			effect: { ja: "場にある相手の「スタジアム」をトラッシュ。トラッシュした場合、次の相手の番、自分はワザのダメージや効果を受けない。" },
		},
		{
			name: { ja: "パワースイング" },
			damage: "60+",
			cost: ["Colorless", "Colorless", "Colorless"],
			effect: { ja: "自分のベンチの「進化ポケモン」の数×10ダメージを追加。" },
		},
	],

	weaknesses: [{ type: "Colorless", value: "+30" }],
	resistances: [{ type: "Lightning", value: "-20" }],

	retreat: 0,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 678152,
				tcgplayer: 607171,
			},
		},
		{
			type: "holo",
			thirdParty: { cardmarket: 678152 },
		},
	],
	rarity: "Holo Rare",
	dexId: [330],
}

export default card
