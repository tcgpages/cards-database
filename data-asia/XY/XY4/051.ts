import { Card } from "../../../interfaces"
import Set from "../XY4"

const card: Card = {
	set: Set,
	name: { ja: "ドンカラス" },
	illustrator: "Hajime Kusajima",
	category: "Pokemon",
	hp: 100,
	types: ["Darkness"],

	description: { ja: "ドンカラスが 低い声で 鳴くと すぐさま ヤミカラスが 集まるため 夜を招くもの とも 言われる。" },
	stage: "Stage1",
	evolveFrom: { ja: "ヤミカラス" },

	attacks: [
		{
			name: { ja: "さいみんはどう" },
			damage: 20,
			cost: ["Darkness"],
			effect: { ja: "相手のバトルポケモンをねむりにする。" },
		},
		{
			name: { ja: "あくむのまい" },
			damage: "60+",
			cost: ["Darkness", "Colorless", "Colorless"],
			effect: { ja: "相手のバトルポケモンがねむりなら、60ダメージを追加。" },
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
				cardmarket: 564009,
				tcgplayer: 603585,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 564009 },
		},
	],
	rarity: "Uncommon",
	dexId: [430],
}

export default card
