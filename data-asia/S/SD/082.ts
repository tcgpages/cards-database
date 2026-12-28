import { Card } from "../../../interfaces"
import Set from "../SD"

const card: Card = {
	set: Set,
	name: { ja: "アオガラス" },
	illustrator: "Anesaki Dynamic",
	category: "Pokemon",
	hp: 80,
	types: ["Colorless"],

	description: { ja: "足で 小石を つかんで 投げたり ロープを 敵に 巻きつけるなど 道具を あつかう 知恵を もつ。" },
	stage: "Stage1",
	evolveFrom: { ja: "ココガラ" },

	attacks: [
		{
			name: { ja: "ついばむ" },
			damage: 20,
			cost: ["Colorless"],
			effect: { ja: "ダメージを与える前に、相手のバトルポケモンについている「ポケモンのどうぐ」をトラッシュする。" },
		},
		{
			name: { ja: "ドリルくちばし" },
			damage: 50,
			cost: ["Colorless", "Colorless"],
		},
	],

	weaknesses: [{ type: "Lightning", value: "×2" }],
	resistances: [{ type: "Fighting", value: "-30" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 482104,
				tcgplayer: 594989,
			},
		},
	],
	regulationMark: "D",
	rarity: "None",
	dexId: [822],
}

export default card
