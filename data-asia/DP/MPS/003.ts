import { Card } from "../../../interfaces"
import Set from "../MPS"

const card: Card = {
	set: Set,
	name: { ja: "結晶塔のエンテイ" },
	illustrator: "Kagemaru Himeno",
	category: "Pokemon",
	hp: 80,
	types: ["Fire"],

	description: { ja: "しょうじょの さみしいこころに はんのうして あらわれた。 けっしょうとうに でいりできる ゆいいつのそんざい。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "ほえる" },
			cost: ["Colorless"],
			effect: { ja: "相手を相手のベンチポケモンと入れ替える。入れ替えるベンチポケモンは相手プレイヤーが選ぶ。" },
		},
		{
			name: { ja: "ほのおのうず" },
			damage: 70,
			cost: ["Fire", "Fire", "Colorless"],
			effect: { ja: "自分の基本エネルギーを2個トラッシュ。（トラッシュできないなら、このワザは失敗。）" },
		},
	],

	weaknesses: [{ type: "Water", value: "+20" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "holo",
			thirdParty: {
				cardmarket: 566543,
				tcgplayer: 613777,
			},
		},
	],
	rarity: "None",
	dexId: [244],
}

export default card
