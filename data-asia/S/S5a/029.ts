import { Card } from "../../../interfaces"
import Set from "../S5a"

const card: Card = {
	set: Set,

	name: {
		ja: "ペロリーム",
		'zh-tw': "胖甜妮",
		th: "เพโรรีม"
	},

	illustrator: "Saya Tsuruta",
	category: "Pokemon",
	hp: 110,
	types: ["Psychic"],

	description: {
		ja: "体毛に たくさん 空気を 含んでいるので 触り心地は 柔らかく 見た目より 軽い。",
		'zh-tw': "因為體毛裡富含空氣，所以摸起來十分柔軟，重量也比看起來要輕。",
		th: "ขนตามตัวของมันมีอากาศบรรจุอยู่เป็นจำนวนมาก ก็เลยนุ่มมือเวลาสัมผัสและตัวเบากว่าที่เห็น"
	},

	stage: "Stage1",

	attacks: [{
		name: {
			ja: "においをたどる",
			'zh-tw': "探尋氣味",
			th: "ตามกลิ่น"
		},

		effect: {
			ja: "コインを3回投げ、オモテの数ぶんまで、自分のトラッシュから好きなカードを選び、相手に見せて、手札に加える。",
			'zh-tw': "擲3次硬幣，從自己的棄牌區任意選擇最多與正面出現的次數相同數量的卡，在給對手看過後加入手牌。",
			th: "ทอยเหรียญ 3 ครั้ง เลือกการ์ดที่ชอบจากตำแหน่งทิ้งการ์ดฝ่ายเราได้สูงสุดไม่เกินจำนวนครั้งที่ออกหัว ให้ฝ่ายตรงข้ามดู แล้วนำขึ้นมือ"
		},

		cost: ["Colorless", "Colorless"]
	}, {
		name: {
			ja: "ようせいのかぜ",
			'zh-tw': "妖精之風",
			th: "สายลมแห่งภูตพราย"
		},

		damage: 80,
		cost: ["Colorless", "Colorless", "Colorless"]
	}],

	weaknesses: [{
		type: "Metal",
		value: "×2"
	}],

	retreat: 2,
	regulationMark: "E",
	evolveFrom: { ja: "ペロッパフ" },
	variants: [
		{
			type: "normal",
			thirdParty: { tcgplayer: 570394 },
			languages: ["ja"],
		},
	],
	rarity: "Uncommon",
	dexId: [685]
}

export default card