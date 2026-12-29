import { Card } from "../../../interfaces"
import Set from "../XY11a"

const card: Card = {
	set: Set,
	name: { ja: "ランプラー" },
	illustrator: "miki kudo",
	category: "Pokemon",
	hp: 80,
	types: ["Psychic"],

	description: { ja: "臨終の 際に 現れて 魂が 肉体を 離れると すかさず 吸い取ってしまうのだ。" },
	stage: "Stage1",
	evolveFrom: { ja: "ヒトモシ" },

	attacks: [
		{
			name: { ja: "あわせかがみ" },
			cost: ["Colorless"],
			effect: { ja: "おたがいのプレイヤーは、それぞれ、自分の手札を4枚にする。（多いなら手札をトラッシュし、少ないなら山札を引く。4枚にするのは相手から。）" },
		},
		{
			name: { ja: "ゆれるほのお" },
			damage: 20,
			cost: ["Psychic", "Colorless"],
			effect: { ja: "相手のバトルポケモンをねむりにする。" },
		},
	],

	weaknesses: [{ type: "Darkness", value: "×2" }],
	resistances: [{ type: "Fighting", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 562644,
				tcgplayer: 603231,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 562644 },
		},
	],
	rarity: "Common",
	dexId: [608],
}

export default card
